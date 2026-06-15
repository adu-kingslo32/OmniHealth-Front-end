import React from 'react';

const tones = {
  teal: {
    value: 'text-teal-900',
    dot: 'bg-teal-600',
    ring: 'ring-teal-100',
    surface: 'bg-teal-50/80',
  },
  amber: {
    value: 'text-amber-900',
    dot: 'bg-amber-500',
    ring: 'ring-amber-100',
    surface: 'bg-amber-50/90',
  },
  blue: {
    value: 'text-sky-900',
    dot: 'bg-sky-500',
    ring: 'ring-sky-100',
    surface: 'bg-sky-50/90',
  },
  green: {
    value: 'text-emerald-900',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-100',
    surface: 'bg-emerald-50/90',
  },
};

export default function DoctorStatCard({ label, value, tone = 'teal' }) {
  const palette = tones[tone] || tones.teal;

  return (
    <div className="rounded-[26px] border border-slate-200/80 bg-white/88 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${palette.dot}`} />
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {label}
            </p>
          </div>

          <div className={`mt-3 text-[2rem] font-semibold leading-none tracking-[-0.04em] ${palette.value}`}>
            {value}
          </div>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${palette.surface} ring-1 ${palette.ring}`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${palette.dot}`} />
        </div>
      </div>
    </div>
  );
}