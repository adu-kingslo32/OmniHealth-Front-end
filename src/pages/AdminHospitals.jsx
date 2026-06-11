import React, { useEffect, useMemo, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const PLAN_COLORS = {
  Basic: 'bg-gray-100 text-gray-600 border-gray-200',
  Pro: 'bg-teal-pale text-teal border-teal-light/40',
  Enterprise: 'bg-accent-light text-amber-700 border-accent/30',
};

const STATUS_COLORS = {
  active: 'bg-green-50 text-green-700 border-green-200',
  suspended: 'bg-red-50 text-red-600 border-red-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

const APPROVAL_STATUS_COLORS = {
  approved: 'bg-green-50 text-green-700 border-green-200',
  under_review: 'bg-amber-50 text-amber-700 border-amber-200',
  pending_documents: 'bg-orange-50 text-orange-700 border-orange-200',
  rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

const DOC_STATUS_COLORS = {
  verified: 'bg-green-50 text-green-700 border-green-200',
  uploaded: 'bg-blue-50 text-blue-700 border-blue-200',
  pending_review: 'bg-amber-50 text-amber-700 border-amber-200',
  flagged: 'bg-rose-50 text-rose-700 border-rose-200',
  missing: 'bg-gray-100 text-gray-600 border-gray-200',
};

const INITIAL_HOSPITALS = [
  {
    id: 1,
    name: 'Central General Hospital',
    location: 'Yaoundé',
    region: 'Centre',
    doctors: 42,
    patients: 1820,
    plan: 'Pro',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Jan 12, 2025',
    submittedAt: 'Jan 6, 2025',
    revenue: '450,000 XAF',
    adminName: 'Dr. Alain Mvondo',
    adminEmail: 'admin@centralgeneral.cm',
    adminPhone: '+237 677 103 220',
    subdomain: 'central-general.omnihealth.cm',
    notes: 'Operational tenant with stable usage and no outstanding compliance issues.',
    documents: [
      { id: 'cg-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'cg-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'cg-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'cg-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Awaiting brand review' },
    ],
  },
  {
    id: 2,
    name: 'Douala Specialist Clinic',
    location: 'Douala',
    region: 'Littoral',
    doctors: 67,
    patients: 3104,
    plan: 'Enterprise',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Feb 3, 2025',
    submittedAt: 'Jan 26, 2025',
    revenue: '980,000 XAF',
    adminName: 'Mme. Clarisse Etame',
    adminEmail: 'ceo@doualaspecialist.cm',
    adminPhone: '+237 690 455 880',
    subdomain: 'douala-specialist.omnihealth.cm',
    notes: 'Enterprise hospital with advanced analytics enabled.',
    documents: [
      { id: 'ds-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'ds-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'ds-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Renewal received' },
      { id: 'ds-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Approved for tenant branding' },
    ],
  },
  {
    id: 3,
    name: 'Bamenda Children Hospital',
    location: 'Bamenda',
    region: 'North-West',
    doctors: 28,
    patients: 940,
    plan: 'Basic',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Mar 18, 2025',
    submittedAt: 'Mar 11, 2025',
    revenue: '210,000 XAF',
    adminName: 'Dr. Grace Nfor',
    adminEmail: 'admin@bamendachildren.cm',
    adminPhone: '+237 681 945 002',
    subdomain: 'bamenda-children.omnihealth.cm',
    notes: 'Strong pediatric-focused tenant with moderate monthly growth.',
    documents: [
      { id: 'bc-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'bc-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'bc-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'bc-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for use' },
    ],
  },
  {
    id: 4,
    name: 'Garoua Regional Clinic',
    location: 'Garoua',
    region: 'North',
    doctors: 19,
    patients: 620,
    plan: 'Pro',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Apr 5, 2025',
    submittedAt: 'Mar 30, 2025',
    revenue: '380,000 XAF',
    adminName: 'Moussa Abdou',
    adminEmail: 'director@garouaregional.cm',
    adminPhone: '+237 694 203 174',
    subdomain: 'garoua-regional.omnihealth.cm',
    notes: 'Portal active and stable. Awaiting additional branding update from hospital team.',
    documents: [
      { id: 'gr-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'gr-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'gr-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'gr-4', name: 'Hospital Logo', status: 'missing', lastAction: 'Logo still required' },
    ],
  },
  {
    id: 5,
    name: 'Ebolowa District Hospital',
    location: 'Ebolowa',
    region: 'South',
    doctors: 11,
    patients: 310,
    plan: 'Basic',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Apr 22, 2025',
    submittedAt: 'Apr 15, 2025',
    revenue: '120,000 XAF',
    adminName: 'Dr. Mireille Obam',
    adminEmail: 'admin@ebolowadistrict.cm',
    adminPhone: '+237 653 812 199',
    subdomain: 'ebolowa-district.omnihealth.cm',
    notes: 'Basic plan hospital with low but consistent onboarding volume.',
    documents: [
      { id: 'ed-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'ed-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'ed-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'ed-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Brand asset uploaded' },
    ],
  },
  {
    id: 6,
    name: 'Maroua Eye Centre',
    location: 'Maroua',
    region: 'Far North',
    doctors: 8,
    patients: 205,
    plan: 'Basic',
    status: 'suspended',
    approvalStatus: 'approved',
    joined: 'May 1, 2025',
    submittedAt: 'Apr 24, 2025',
    revenue: '90,000 XAF',
    adminName: 'Dr. Youssouf Adamou',
    adminEmail: 'ops@marouaeye.cm',
    adminPhone: '+237 675 401 311',
    subdomain: 'maroua-eye.omnihealth.cm',
    notes: 'Temporarily suspended pending subscription renewal and updated tax clearance.',
    documents: [
      { id: 'me-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'me-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'me-3', name: 'Tax Clearance', status: 'flagged', lastAction: 'Needs updated copy' },
      { id: 'me-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Approved for tenant site' },
    ],
  },
  {
    id: 7,
    name: 'Ngaoundéré Poly Clinic',
    location: 'Ngaoundéré',
    region: 'Adamawa',
    doctors: 22,
    patients: 510,
    plan: 'Pro',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'May 14, 2025',
    submittedAt: 'May 7, 2025',
    revenue: '310,000 XAF',
    adminName: 'Dr. Salifou Hamadou',
    adminEmail: 'admin@ngaounderepoly.cm',
    adminPhone: '+237 699 125 833',
    subdomain: 'ngaoundere-poly.omnihealth.cm',
    notes: 'Growing tenant with healthy doctor onboarding metrics.',
    documents: [
      { id: 'np-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'np-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'np-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'np-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for use' },
    ],
  },
  {
    id: 8,
    name: 'Buea Medical Centre',
    location: 'Buea',
    region: 'South-West',
    doctors: 15,
    patients: 430,
    plan: 'Basic',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Jun 2, 2025',
    submittedAt: 'May 28, 2025',
    revenue: '155,000 XAF',
    adminName: 'Judith Ewane',
    adminEmail: 'admin@bueamedical.cm',
    adminPhone: '+237 670 554 210',
    subdomain: 'buea-medical.omnihealth.cm',
    notes: 'Newly approved hospital. Monitoring first-month usage.',
    documents: [
      { id: 'bm-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'bm-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'bm-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'bm-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for tenant branding' },
    ],
  },
  {
    id: 9,
    name: 'Kumba Referral Hospital',
    location: 'Kumba',
    region: 'South-West',
    doctors: 31,
    patients: 870,
    plan: 'Pro',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Jun 8, 2025',
    submittedAt: 'Jun 1, 2025',
    revenue: '420,000 XAF',
    adminName: 'Dr. Beatrice Foko',
    adminEmail: 'portal@kumbareferral.cm',
    adminPhone: '+237 681 332 720',
    subdomain: 'kumba-referral.omnihealth.cm',
    notes: 'Strong activation after approval. Support team requested faster lab module rollout.',
    documents: [
      { id: 'kr-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'kr-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'kr-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'kr-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for tenant branding' },
    ],
  },
  {
    id: 10,
    name: 'Limbe District Hospital',
    location: 'Limbe',
    region: 'South-West',
    doctors: 18,
    patients: 490,
    plan: 'Basic',
    status: 'active',
    approvalStatus: 'approved',
    joined: 'Jun 9, 2025',
    submittedAt: 'Jun 4, 2025',
    revenue: '140,000 XAF',
    adminName: 'Dr. Nanje Eposi',
    adminEmail: 'admin@limbedistrict.cm',
    adminPhone: '+237 694 888 103',
    subdomain: 'limbe-district.omnihealth.cm',
    notes: 'Recently activated and aligned with standard onboarding checklist.',
    documents: [
      { id: 'ld-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Verified by compliance team' },
      { id: 'ld-2', name: 'Business Registration', status: 'verified', lastAction: 'Verified by onboarding' },
      { id: 'ld-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'ld-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for use' },
    ],
  },
  {
    id: 11,
    name: 'St. Mary Women’s Hospital',
    location: 'Bafoussam',
    region: 'West',
    doctors: 14,
    patients: 0,
    plan: 'Pro',
    status: 'pending',
    approvalStatus: 'under_review',
    joined: '—',
    submittedAt: 'Jun 7, 2026',
    revenue: '0 XAF',
    adminName: 'Dr. Esther Kamto',
    adminEmail: 'director@stmarywomen.cm',
    adminPhone: '+237 676 440 529',
    subdomain: 'stmary-women.omnihealth.cm',
    notes: 'Documents submitted. Pending final review from super admin.',
    documents: [
      { id: 'sw-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Checked by compliance' },
      { id: 'sw-2', name: 'Business Registration', status: 'verified', lastAction: 'Confirmed valid' },
      { id: 'sw-3', name: 'Tax Clearance', status: 'pending_review', lastAction: 'Awaiting verification' },
      { id: 'sw-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Pending brand review' },
    ],
  },
  {
    id: 12,
    name: 'Hope Diagnostic Centre',
    location: 'Kribi',
    region: 'South',
    doctors: 6,
    patients: 0,
    plan: 'Basic',
    status: 'pending',
    approvalStatus: 'under_review',
    joined: '—',
    submittedAt: 'Jun 8, 2026',
    revenue: '0 XAF',
    adminName: 'Roland Mba',
    adminEmail: 'admin@hopediagnostic.cm',
    adminPhone: '+237 695 772 814',
    subdomain: 'hope-diagnostic.omnihealth.cm',
    notes: 'Business registration document is clear, but logo file quality should be improved.',
    documents: [
      { id: 'hd-1', name: 'MINSANTE Authorisation', status: 'verified', lastAction: 'Checked by compliance' },
      { id: 'hd-2', name: 'Business Registration', status: 'verified', lastAction: 'Confirmed valid' },
      { id: 'hd-3', name: 'Tax Clearance', status: 'verified', lastAction: 'Current and valid' },
      { id: 'hd-4', name: 'Hospital Logo', status: 'flagged', lastAction: 'Low quality upload' },
    ],
  },
  {
    id: 13,
    name: 'Mile 4 Community Clinic',
    location: 'Buea',
    region: 'South-West',
    doctors: 9,
    patients: 0,
    plan: 'Basic',
    status: 'pending',
    approvalStatus: 'pending_documents',
    joined: '—',
    submittedAt: 'Jun 9, 2026',
    revenue: '0 XAF',
    adminName: 'Sister Linda Besong',
    adminEmail: 'clinic@mile4community.cm',
    adminPhone: '+237 678 009 145',
    subdomain: 'mile4-community.omnihealth.cm',
    notes: 'Awaiting updated tax clearance and official MINSANTE stamp.',
    documents: [
      { id: 'm4-1', name: 'MINSANTE Authorisation', status: 'flagged', lastAction: 'Stamp not clearly visible' },
      { id: 'm4-2', name: 'Business Registration', status: 'verified', lastAction: 'Confirmed valid' },
      { id: 'm4-3', name: 'Tax Clearance', status: 'missing', lastAction: 'Still not uploaded' },
      { id: 'm4-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Ready for review' },
    ],
  },
  {
    id: 14,
    name: 'North Star Cardio Centre',
    location: 'Douala',
    region: 'Littoral',
    doctors: 0,
    patients: 0,
    plan: 'Enterprise',
    status: 'rejected',
    approvalStatus: 'rejected',
    joined: '—',
    submittedAt: 'Jun 3, 2026',
    revenue: '0 XAF',
    adminName: 'Dr. Michel Talla',
    adminEmail: 'ops@northstarcardio.cm',
    adminPhone: '+237 682 771 512',
    subdomain: 'northstar-cardio.omnihealth.cm',
    notes: 'Application rejected due to incomplete regulatory documentation.',
    documents: [
      { id: 'ns-1', name: 'MINSANTE Authorisation', status: 'missing', lastAction: 'Never uploaded' },
      { id: 'ns-2', name: 'Business Registration', status: 'flagged', lastAction: 'Unclear and incomplete' },
      { id: 'ns-3', name: 'Tax Clearance', status: 'missing', lastAction: 'Never uploaded' },
      { id: 'ns-4', name: 'Hospital Logo', status: 'uploaded', lastAction: 'Uploaded but unused' },
    ],
  },
];

function formatApprovalLabel(value) {
  return value.replace(/_/g, ' ');
}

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

function ReviewPanel({
  hospital,
  note,
  documentMessage,
  onNoteChange,
  onClose,
  onApprove,
  onReject,
  onRequestChanges,
  onToggleSuspend,
  onVisitPortal,
  onOpenDocument,
  onVerifyDocument,
  onFlagDocument,
  onSaveNote,
}) {
  if (!hospital) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Hospital Review Panel
            </p>
            <h2 className="font-display text-2xl font-bold text-navy leading-tight">
              {hospital.name}
            </h2>
            <p className="text-sm text-textmuted mt-1">
              {hospital.location}, {hospital.region}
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
            {[
              ['Doctors', hospital.doctors],
              ['Patients', hospital.patients.toLocaleString()],
              ['Submitted', hospital.submittedAt],
              ['Revenue', hospital.revenue],
            ].map(([label, value]) => (
              <div key={label} className="bg-offwhite rounded-2xl p-4 border border-gray-100">
                <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
                  {label}
                </div>
                <div className="font-display font-bold text-navy text-base">{value}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PLAN_COLORS[hospital.plan]}`}>
              {hospital.plan} Plan
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[hospital.status]}`}>
              {hospital.status}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${APPROVAL_STATUS_COLORS[hospital.approvalStatus]}`}>
              {formatApprovalLabel(hospital.approvalStatus)}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Admin Contact</h3>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              <InfoBlock label="Admin Name" value={hospital.adminName} />
              <InfoBlock label="Admin Email" value={hospital.adminEmail} />
              <InfoBlock label="Admin Phone" value={hospital.adminPhone} />
              <InfoBlock label="Subdomain" value={hospital.subdomain} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-navy">Submitted Documents</h3>
              <span className="text-xs text-textmuted">Review and update verification states</span>
            </div>

            <div className="p-5 space-y-3">
              {hospital.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-xl border border-gray-100 bg-offwhite px-4 py-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-teal">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16l4-3 4 3 4-3 4 3V8z" />
                          <line x1="9" y1="9" x2="15" y2="9" />
                          <line x1="9" y1="13" x2="15" y2="13" />
                        </svg>
                      </div>

                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-navy">{doc.name}</div>
                        <div className="text-xs text-textmuted mt-1">{doc.lastAction}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${DOC_STATUS_COLORS[doc.status]}`}>
                        {formatApprovalLabel(doc.status)}
                      </span>

                      <button
                        onClick={() => onOpenDocument(doc.id)}
                        className="text-xs font-semibold px-3 py-2 rounded-xl border border-gray-200 text-navy hover:bg-white transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => onVerifyDocument(doc.id)}
                        className="text-xs font-semibold px-3 py-2 rounded-xl bg-teal text-white hover:bg-teal-dark transition-colors"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => onFlagDocument(doc.id)}
                        className="text-xs font-semibold px-3 py-2 rounded-xl bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                      >
                        Flag
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {documentMessage && (
                <div className="text-xs text-teal font-medium bg-teal-pale rounded-xl px-3 py-2 border border-teal-light/30">
                  {documentMessage}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Internal Review Notes</h3>
            </div>
            <div className="p-5">
              <textarea
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                rows={6}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none transition-all"
                placeholder="Add approval reasoning, compliance comments, or follow-up actions..."
              />
              <div className="flex justify-between items-center mt-3 gap-3">
                <p className="text-xs text-textmuted">
                  Save review notes before switching to another hospital if you want to keep changes.
                </p>
                <button
                  onClick={onSaveNote}
                  className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-semibold hover:opacity-95 transition-opacity"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Current Overview</h3>
            </div>
            <div className="p-5">
              <p className="text-sm text-textmuted leading-7">{hospital.notes}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={onApprove}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              Approve Hospital
            </button>
            <button
              onClick={onRequestChanges}
              className="bg-amber-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-amber-600 transition-colors shadow-sm"
            >
              Request Changes
            </button>
            <button
              onClick={onReject}
              className="bg-rose-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Reject Application
            </button>
            <button
              onClick={onToggleSuspend}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              {hospital.status === 'suspended' ? 'Reactivate Hospital' : 'Suspend Hospital'}
            </button>
            <button
              onClick={onVisitPortal}
              className="sm:col-span-2 border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Visit Tenant Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminHospitals() {
  const [hospitals, setHospitals] = useState(INITIAL_HOSPITALS);
  const [search, setSearch] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');
  const [selected, setSelected] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [documentMessage, setDocumentMessage] = useState('');

  const tableSectionRef = useRef(null);

  const regions = useMemo(() => {
    return ['all', ...new Set(hospitals.map((h) => h.region))];
  }, [hospitals]);

  const stats = useMemo(() => {
    return {
      totalHospitals: hospitals.length,
      pendingApprovals: hospitals.filter((h) => h.status === 'pending').length,
      activeHospitals: hospitals.filter((h) => h.status === 'active').length,
      suspendedHospitals: hospitals.filter((h) => h.status === 'suspended').length,
      rejectedApplications: hospitals.filter((h) => h.status === 'rejected').length,
      totalDoctors: hospitals.reduce((sum, h) => sum + h.doctors, 0),
    };
  }, [hospitals]);

  const filtered = useMemo(() => {
    return hospitals.filter((hospital) => {
      const q = search.toLowerCase();
      const matchQ =
        hospital.name.toLowerCase().includes(q) ||
        hospital.location.toLowerCase().includes(q) ||
        hospital.region.toLowerCase().includes(q) ||
        hospital.adminName.toLowerCase().includes(q);

      const matchPlan = filterPlan === 'all' || hospital.plan === filterPlan;
      const matchStatus = filterStatus === 'all' || hospital.status === filterStatus;
      const matchRegion = filterRegion === 'all' || hospital.region === filterRegion;

      return matchQ && matchPlan && matchStatus && matchRegion;
    });
  }, [hospitals, search, filterPlan, filterStatus, filterRegion]);

  const scrollToTable = () => {
    tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectHospital = (hospital) => {
    setSelected(hospital);
    setReviewNote(hospital.notes || '');
    setDocumentMessage('');
  };

  const syncSelectedHospital = (updatedList, selectedId) => {
    if (!selectedId) return;
    const nextSelected = updatedList.find((item) => item.id === selectedId);
    if (nextSelected) {
      setSelected(nextSelected);
      setReviewNote(nextSelected.notes || '');
    }
  };

  const updateHospital = (id, updater) => {
    setHospitals((prev) => {
      const updated = prev.map((hospital) =>
        hospital.id === id ? updater(hospital) : hospital
      );
      syncSelectedHospital(updated, selected?.id);
      return updated;
    });
  };

  const handleApprove = () => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      status: 'active',
      approvalStatus: 'approved',
      joined: hospital.joined === '—' ? 'Jun 11, 2026' : hospital.joined,
      notes: reviewNote || 'Hospital approved and activated on OmniHealth.',
    }));
  };

  const handleReject = () => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      status: 'rejected',
      approvalStatus: 'rejected',
      notes: reviewNote || 'Application rejected due to incomplete verification.',
    }));
  };

  const handleRequestChanges = () => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      status: 'pending',
      approvalStatus: 'pending_documents',
      notes: reviewNote || 'Changes requested before approval can continue.',
    }));
  };

  const handleToggleSuspend = () => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      status: hospital.status === 'suspended' ? 'active' : 'suspended',
      notes:
        reviewNote ||
        (hospital.status === 'suspended'
          ? 'Hospital reactivated by super admin.'
          : 'Hospital suspended by super admin pending review.'),
    }));
  };

  const handleSaveNote = () => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      notes: reviewNote || hospital.notes,
    }));
  };

  const handleOpenDocument = (docId) => {
    if (!selected) return;
    const doc = selected.documents.find((item) => item.id === docId);
    if (!doc) return;
    setDocumentMessage(`Opened preview for "${doc.name}" in review mode.`);
  };

  const handleVerifyDocument = (docId) => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      documents: hospital.documents.map((doc) =>
        doc.id === docId
          ? { ...doc, status: 'verified', lastAction: 'Marked as verified by super admin' }
          : doc
      ),
    }));
    const doc = selected.documents.find((item) => item.id === docId);
    setDocumentMessage(doc ? `"${doc.name}" has been marked as verified.` : 'Document verified.');
  };

  const handleFlagDocument = (docId) => {
    if (!selected) return;
    updateHospital(selected.id, (hospital) => ({
      ...hospital,
      documents: hospital.documents.map((doc) =>
        doc.id === docId
          ? { ...doc, status: 'flagged', lastAction: 'Flagged for follow-up review' }
          : doc
      ),
      approvalStatus: hospital.approvalStatus === 'approved' ? 'under_review' : hospital.approvalStatus,
    }));
    const doc = selected.documents.find((item) => item.id === docId);
    setDocumentMessage(doc ? `"${doc.name}" has been flagged for follow-up.` : 'Document flagged.');
  };

  const handleVisitPortal = () => {
    if (!selected) return;
    setDocumentMessage(`Portal visit action opened for ${selected.subdomain}.`);
  };

  const handleExport = () => {
    const rows = [
      [
        'Hospital',
        'Location',
        'Region',
        'Admin Name',
        'Admin Email',
        'Plan',
        'Status',
        'Approval Status',
        'Doctors',
        'Patients',
        'Submitted',
        'Joined',
        'Subdomain',
      ],
      ...filtered.map((hospital) => [
        hospital.name,
        hospital.location,
        hospital.region,
        hospital.adminName,
        hospital.adminEmail,
        hospital.plan,
        hospital.status,
        hospital.approvalStatus,
        hospital.doctors,
        hospital.patients,
        hospital.submittedAt,
        hospital.joined,
        hospital.subdomain,
      ]),
    ];

    downloadCSV('omnihealth-hospitals.csv', rows);
  };

  const statButtons = [
    {
      label: 'Total Hospitals',
      value: stats.totalHospitals,
      color: '#0a9396',
      bg: 'bg-teal-pale',
      onClick: () => {
        setFilterStatus('all');
        setFilterPlan('all');
        setFilterRegion('all');
        scrollToTable();
      },
    },
    {
      label: 'Pending Approvals',
      value: stats.pendingApprovals,
      color: '#d97706',
      bg: 'bg-amber-50',
      onClick: () => {
        setFilterStatus('pending');
        scrollToTable();
      },
    },
    {
      label: 'Active Hospitals',
      value: stats.activeHospitals,
      color: '#16a34a',
      bg: 'bg-green-50',
      onClick: () => {
        setFilterStatus('active');
        scrollToTable();
      },
    },
    {
      label: 'Suspended',
      value: stats.suspendedHospitals,
      color: '#dc2626',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('suspended');
        scrollToTable();
      },
    },
    {
      label: 'Rejected',
      value: stats.rejectedApplications,
      color: '#be123c',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('rejected');
        scrollToTable();
      },
    },
    {
      label: 'Total Doctors',
      value: stats.totalDoctors.toLocaleString(),
      color: '#1458b8',
      bg: 'bg-blue-50',
      onClick: () => {
        setFilterStatus('all');
        scrollToTable();
      },
    },
  ];

  return (
    <DashboardLayout
      title="Hospitals + Approvals"
      subtitle="Review hospital registrations, verify documents, and manage active tenant portals across OmniHealth"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
          {statButtons.map((item) => (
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
                  placeholder="Search by hospital, admin name, location, or region…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={handleExport}
                className="px-4 py-3 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Registry
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {['all', 'Basic', 'Pro', 'Enterprise'].map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setFilterPlan(plan)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      filterPlan === plan
                        ? 'bg-navy text-white'
                        : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                    }`}
                  >
                    {plan === 'all' ? 'All Plans' : plan}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'active', 'suspended', 'rejected'].map((status) => (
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

              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setFilterRegion(region)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      filterRegion === region
                        ? 'bg-navy text-white'
                        : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                    }`}
                  >
                    {region === 'all' ? 'All Regions' : region}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div ref={tableSectionRef} className="px-4 sm:px-5 py-4 border-b border-gray-100 bg-offwhite/70">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Hospital Registry</h3>
                <p className="text-sm text-textmuted mt-1">
                  Click any hospital row to open approval review and management actions.
                </p>
              </div>
              <div className="text-xs text-textmuted">
                Showing {filtered.length} of {hospitals.length} hospitals
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1160px]">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  {[
                    'Hospital',
                    'Region',
                    'Primary Admin',
                    'Doctors',
                    'Patients',
                    'Plan',
                    'Portal Status',
                    'Approval',
                    'Submitted',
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
                {filtered.map((hospital) => (
                  <tr
                    key={hospital.id}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                    onClick={() => handleSelectHospital(hospital)}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-teal-pale flex items-center justify-center flex-shrink-0 text-teal text-sm font-bold">
                          {hospital.name
                            .split(' ')
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-navy group-hover:text-teal transition-colors truncate">
                            {hospital.name}
                          </div>
                          <div className="text-xs text-textmuted truncate">{hospital.subdomain}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">
                      {hospital.location}, {hospital.region}
                    </td>

                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-navy">{hospital.adminName}</div>
                      <div className="text-xs text-textmuted">{hospital.adminEmail}</div>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-navy tabular-nums">
                      {hospital.doctors}
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-navy tabular-nums">
                      {hospital.patients.toLocaleString()}
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_COLORS[hospital.plan]}`}>
                        {hospital.plan}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[hospital.status]}`}>
                        {hospital.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${APPROVAL_STATUS_COLORS[hospital.approvalStatus]}`}>
                        {formatApprovalLabel(hospital.approvalStatus)}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-xs text-textmuted whitespace-nowrap">
                      {hospital.submittedAt}
                    </td>

                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectHospital(hospital);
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

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="w-14 h-14 rounded-2xl bg-offwhite border border-gray-100 mx-auto flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-6 h-6">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="font-display text-lg font-bold text-navy mb-1">No hospitals found</div>
                <p className="text-sm text-textmuted">
                  Try changing your search text or filter selections.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <ReviewPanel
          hospital={selected}
          note={reviewNote}
          documentMessage={documentMessage}
          onNoteChange={setReviewNote}
          onClose={() => {
            setSelected(null);
            setDocumentMessage('');
          }}
          onApprove={handleApprove}
          onReject={handleReject}
          onRequestChanges={handleRequestChanges}
          onToggleSuspend={handleToggleSuspend}
          onVisitPortal={handleVisitPortal}
          onOpenDocument={handleOpenDocument}
          onVerifyDocument={handleVerifyDocument}
          onFlagDocument={handleFlagDocument}
          onSaveNote={handleSaveNote}
        />
      )}
    </DashboardLayout>
  );
}