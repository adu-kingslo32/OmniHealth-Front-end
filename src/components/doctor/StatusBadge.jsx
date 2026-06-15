import React from 'react';

const badgeMap = {
  completed: {
    label: 'Completed',
    className: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100',
  },
  pending: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-800 ring-1 ring-amber-100',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-sky-50 text-sky-800 ring-1 ring-sky-100',
  },
  upcoming: {
    label: 'Upcoming',
    className: 'bg-orange-50 text-orange-800 ring-1 ring-orange-100',
  },
  next: {
    label: 'Next up',
    className: 'bg-blue-50 text-blue-800 ring-1 ring-blue-100',
  },
  inprogress: {
    label: 'In progress',
    className: 'bg-teal-50 text-teal-800 ring-1 ring-teal-100',
  },
  active: {
    label: 'Active',
    className: 'bg-teal-50 text-teal-800 ring-1 ring-teal-100',
  },
  unread: {
    label: 'Unread',
    className: 'bg-rose-50 text-rose-800 ring-1 ring-rose-100',
  },
  urgent: {
    label: 'Urgent',
    className: 'bg-rose-50 text-rose-800 ring-1 ring-rose-100',
  },
  high: {
    label: 'High priority',
    className: 'bg-rose-50 text-rose-800 ring-1 ring-rose-100',
  },
  medium: {
    label: 'Medium priority',
    className: 'bg-amber-50 text-amber-800 ring-1 ring-amber-100',
  },
  low: {
    label: 'Low priority',
    className: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
  },
  draft: {
    label: 'Draft',
    className: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
  },
  review: {
    label: 'In review',
    className: 'bg-violet-50 text-violet-800 ring-1 ring-violet-100',
  },
  submitted: {
    label: 'Submitted',
    className: 'bg-teal-50 text-teal-800 ring-1 ring-teal-100',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
  },
};

function normalize(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[-_]/g, '');
}

export default function StatusBadge({ value }) {
  const key = normalize(value);
  const config = badgeMap[key] || {
    label: value || 'Status',
    className: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.01em] ${config.className}`}
    >
      {config.label}
    </span>
  );
}