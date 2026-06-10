import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const PENDING = [
  { id:1, name:'Garoua Regional Clinic',    location:'Garoua',   type:'General',    docs:['Registration cert','MINSANTE license','Tax clearance'], submitted:'Apr 5, 2025',  contact:'Dr. Hamidou Moussa',  phone:'+237 670 123 456', status:'pending' },
  { id:2, name:'Ebolowa District Hospital', location:'Ebolowa',  type:'Specialist', docs:['Registration cert','MINSANTE license'], submitted:'Apr 22, 2025', contact:'Dr. Marie Ekwalla',   phone:'+237 655 987 321', status:'pending' },
  { id:3, name:'Kribi Beach Clinic',        location:'Kribi',    type:'General',    docs:['Registration cert','MINSANTE license','Tax clearance','Insurance'], submitted:'May 30, 2025', contact:'Dr. Pierre Nkomo', phone:'+237 699 445 112', status:'pending' },
  { id:4, name:'Bertoua Health Centre',     location:'Bertoua',  type:'General',    docs:['Registration cert'], submitted:'Jun 1, 2025',  contact:'Dr. Aissatou Ba',    phone:'+237 677 234 890', status:'pending' },
];

const REVIEWED = [
  { id:5, name:'Maroua Eye Centre',         location:'Maroua',   type:'Specialist', docs:['Registration cert'], submitted:'May 1, 2025',  contact:'Dr. Ibrahim Diallo', phone:'+237 681 556 773', status:'rejected',  reason:'Incomplete documentation — missing MINSANTE license' },
  { id:6, name:'Ngaoundéré Poly Clinic',    location:'Ngaoundéré',type:'General',   docs:['Registration cert','MINSANTE license','Tax clearance'], submitted:'May 14, 2025', contact:'Dr. Fatou Sow', phone:'+237 690 112 334', status:'approved', reason:'' },
];

function ApprovalModal({ item, onClose, onAction }) {
  const [reason, setReason] = useState('');
  const [confirming, setConfirming] = useState(null);
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl shadow-card-lg w-full max-w-lg p-8 animate-fadeUp1" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-3 py-1 rounded-full mb-3 inline-block">{item.type}</span>
            <h2 className="font-display text-xl font-bold text-navy">{item.name}</h2>
            <p className="text-sm text-textmuted">{item.location} · Submitted {item.submitted}</p>
          </div>
          <button onClick={onClose} className="text-textmuted hover:text-navy p-1 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="bg-offwhite rounded-xl p-4 mb-5">
          <div className="text-xs font-semibold text-textmuted mb-3 uppercase tracking-wider">Contact Person</div>
          <div className="font-medium text-sm text-navy">{item.contact}</div>
          <div className="text-xs text-textmuted mt-0.5">{item.phone}</div>
        </div>
        <div className="mb-5">
          <div className="text-xs font-semibold text-textmuted mb-3 uppercase tracking-wider">Submitted Documents</div>
          <div className="flex flex-col gap-2">
            {item.docs.map(d => (
              <div key={d} className="flex items-center gap-2.5 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" className="w-4 h-4 flex-shrink-0"><path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"/></svg>
                <span className="text-sm text-navy font-medium">{d}</span>
              </div>
            ))}
          </div>
        </div>
        {item.status === 'pending' && (
          <>
            {confirming === 'reject' && (
              <div className="mb-4">
                <label className="text-xs font-semibold text-navy uppercase tracking-wider mb-1.5 block">Rejection Reason</label>
                <textarea
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 resize-none"
                  placeholder="Explain why this registration is being rejected…"
                  value={reason} onChange={e => setReason(e.target.value)}
                />
              </div>
            )}
            <div className="flex gap-3">
              {confirming !== 'reject' ? (
                <>
                  <button onClick={() => onAction(item.id,'approved','')} className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors">
                    ✓ Approve
                  </button>
                  <button onClick={() => setConfirming('reject')} className="flex-1 border border-red-200 text-red-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors">
                    ✗ Reject
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => { onAction(item.id,'rejected',reason); }} className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors">
                    Confirm Rejection
                  </button>
                  <button onClick={() => setConfirming(null)} className="flex-1 border border-gray-200 text-textmuted py-2.5 rounded-xl text-sm font-semibold hover:bg-offwhite transition-colors">
                    Cancel
                  </button>
                </>
              )}
            </div>
          </>
        )}
        {item.status !== 'pending' && (
          <div className={`rounded-xl px-4 py-3 text-sm font-medium ${item.status === 'approved' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
            {item.status === 'approved' ? '✓ This hospital was approved.' : `✗ Rejected: ${item.reason}`}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminApprovals() {
  const [pending, setPending] = useState(PENDING);
  const [reviewed, setReviewed] = useState(REVIEWED);
  const [selected, setSelected] = useState(null);

  const handleAction = (id, status, reason) => {
    const item = pending.find(p => p.id === id);
    if (!item) return;
    setPending(p => p.filter(x => x.id !== id));
    setReviewed(r => [{ ...item, status, reason }, ...r]);
    setSelected(null);
  };

  const selectedItem = selected
    ? (pending.find(p => p.id === selected) || reviewed.find(r => r.id === selected))
    : null;

  return (
    <DashboardLayout title="Approvals" subtitle="Review and approve hospital registration requests">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label:'Pending Review', value: pending.length, color:'#ee9b00', bg:'bg-accent-light' },
          { label:'Approved',       value: reviewed.filter(r=>r.status==='approved').length, color:'#16a34a', bg:'bg-green-50' },
          { label:'Rejected',       value: reviewed.filter(r=>r.status==='rejected').length, color:'#ef4444', bg:'bg-red-50' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center flex-shrink-0`}>
              <span className="font-display text-xl font-bold" style={{ color: s.color }}>{s.value}</span>
            </div>
            <div>
              <div className="font-semibold text-navy text-sm">{s.label}</div>
              <div className="text-xs text-textmuted">registrations</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pending */}
      <div className="mb-6">
        <h2 className="font-display font-bold text-navy text-base mb-3 flex items-center gap-2">
          Pending Review
          {pending.length > 0 && <span className="bg-accent text-white text-[0.6rem] font-bold px-2 py-0.5 rounded-full">{pending.length}</span>}
        </h2>
        {pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-12 text-center text-textmuted text-sm">
            🎉 No pending approvals — you're all caught up!
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {pending.map(h => (
              <div key={h.id} onClick={() => setSelected(h.id)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:border-teal-light hover:shadow-card cursor-pointer transition-all group">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ee9b00" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-navy text-sm group-hover:text-teal transition-colors">{h.name}</div>
                  <div className="text-xs text-textmuted">{h.location} · Submitted {h.submitted}</div>
                </div>
                <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-textmuted">{h.docs.length} docs</span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-amber-50 text-amber-700 border-amber-200">Pending</span>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors flex-shrink-0">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reviewed */}
      <div>
        <h2 className="font-display font-bold text-navy text-base mb-3">Recently Reviewed</h2>
        <div className="flex flex-col gap-3">
          {reviewed.map(h => (
            <div key={h.id} onClick={() => setSelected(h.id)}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:border-gray-200 hover:shadow-card cursor-pointer transition-all group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${h.status==='approved' ? 'bg-green-50' : 'bg-red-50'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke={h.status==='approved' ? '#16a34a' : '#ef4444'} strokeWidth="2" className="w-5 h-5">
                  {h.status==='approved'
                    ? <><path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"/></>
                    : <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>}
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-navy text-sm">{h.name}</div>
                <div className="text-xs text-textmuted">{h.location} · Submitted {h.submitted}</div>
                {h.reason && <div className="text-xs text-red-500 mt-0.5 truncate">{h.reason}</div>}
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize hidden sm:inline ${h.status==='approved' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>{h.status}</span>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && <ApprovalModal item={selectedItem} onClose={() => setSelected(null)} onAction={handleAction} />}
    </DashboardLayout>
  );
}